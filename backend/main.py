import fastapi
import fastapi.middleware.cors
import secrets
import string
import re
from pydantic import BaseModel
from typing import Optional

app = fastapi.FastAPI()

app.add_middleware(
    fastapi.middleware.cors.CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Character sets
LOWERCASE = string.ascii_lowercase
UPPERCASE = string.ascii_uppercase
DIGITS = string.digits
SPECIAL = "!@#$%^&*()_+-=[]{}|;:,.<>?"

# Ambiguous characters to avoid
AMBIGUOUS = "1lI0Oo"


class PasswordParams(BaseModel):
    length: int = 16
    include_uppercase: bool = True
    include_lowercase: bool = True
    include_numbers: bool = True
    include_special: bool = True
    avoid_ambiguous: bool = False


class WordBasedParams(BaseModel):
    words: list[str]
    include_numbers: bool = True
    include_special: bool = True
    capitalize: bool = True


class PasswordResponse(BaseModel):
    password: str
    strength: str
    strength_score: int
    feedback: list[str]


def calculate_strength(password: str) -> tuple[str, int, list[str]]:
    """Calculate password strength and return (strength_label, score, feedback)"""
    score = 0
    feedback = []
    
    # Length scoring
    length = len(password)
    if length >= 16:
        score += 30
    elif length >= 12:
        score += 20
    elif length >= 8:
        score += 10
    else:
        feedback.append("Password is too short (minimum 8 characters recommended)")
    
    # Character variety scoring
    has_lower = bool(re.search(r'[a-z]', password))
    has_upper = bool(re.search(r'[A-Z]', password))
    has_digit = bool(re.search(r'\d', password))
    has_special = bool(re.search(r'[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]', password))
    
    if has_lower:
        score += 15
    else:
        feedback.append("Add lowercase letters for more security")
    
    if has_upper:
        score += 15
    else:
        feedback.append("Add uppercase letters for more security")
    
    if has_digit:
        score += 15
    else:
        feedback.append("Add numbers for more security")
    
    if has_special:
        score += 25
    else:
        feedback.append("Add special characters for maximum security")
    
    # Determine strength label
    if score >= 80:
        strength = "Strong"
    elif score >= 60:
        strength = "Medium"
    elif score >= 40:
        strength = "Weak"
    else:
        strength = "Very Weak"
    
    if not feedback:
        feedback.append("Excellent password strength!")
    
    return strength, score, feedback


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "service": "SecureMe Password Generator"}


@app.post("/generate", response_model=PasswordResponse)
async def generate_password(params: PasswordParams) -> PasswordResponse:
    """Generate a random password based on specified parameters"""
    
    # Build character pool
    char_pool = ""
    
    if params.include_lowercase:
        chars = LOWERCASE
        if params.avoid_ambiguous:
            chars = "".join(c for c in chars if c not in AMBIGUOUS)
        char_pool += chars
    
    if params.include_uppercase:
        chars = UPPERCASE
        if params.avoid_ambiguous:
            chars = "".join(c for c in chars if c not in AMBIGUOUS)
        char_pool += chars
    
    if params.include_numbers:
        chars = DIGITS
        if params.avoid_ambiguous:
            chars = "".join(c for c in chars if c not in AMBIGUOUS)
        char_pool += chars
    
    if params.include_special:
        char_pool += SPECIAL
    
    # Ensure we have at least some characters
    if not char_pool:
        char_pool = LOWERCASE + UPPERCASE + DIGITS
    
    # Generate password using cryptographically secure random
    password = "".join(secrets.choice(char_pool) for _ in range(params.length))
    
    # Ensure at least one character from each selected category
    required_chars = []
    if params.include_lowercase:
        chars = LOWERCASE if not params.avoid_ambiguous else "".join(c for c in LOWERCASE if c not in AMBIGUOUS)
        required_chars.append(secrets.choice(chars))
    if params.include_uppercase:
        chars = UPPERCASE if not params.avoid_ambiguous else "".join(c for c in UPPERCASE if c not in AMBIGUOUS)
        required_chars.append(secrets.choice(chars))
    if params.include_numbers:
        chars = DIGITS if not params.avoid_ambiguous else "".join(c for c in DIGITS if c not in AMBIGUOUS)
        required_chars.append(secrets.choice(chars))
    if params.include_special:
        required_chars.append(secrets.choice(SPECIAL))
    
    # Replace random positions with required characters
    password_list = list(password)
    for i, char in enumerate(required_chars):
        if i < len(password_list):
            pos = secrets.randbelow(len(password_list))
            password_list[pos] = char
    
    password = "".join(password_list)
    
    strength, score, feedback = calculate_strength(password)
    
    return PasswordResponse(
        password=password,
        strength=strength,
        strength_score=score,
        feedback=feedback
    )


@app.post("/generate-from-words", response_model=PasswordResponse)
async def generate_from_words(params: WordBasedParams) -> PasswordResponse:
    """Generate a memorable password based on user-provided words"""
    
    if not params.words:
        raise fastapi.HTTPException(status_code=400, detail="At least one word is required")
    
    # Process words
    processed_words = []
    for word in params.words:
        word = word.strip()
        if word:
            if params.capitalize:
                # Random capitalization style
                style = secrets.randbelow(3)
                if style == 0:
                    word = word.capitalize()
                elif style == 1:
                    word = word.upper()
                else:
                    word = word.lower()
            processed_words.append(word)
    
    # Join words with optional separators
    separators = ["", "-", "_", "."]
    if params.include_special:
        separators.extend(["@", "#", "$", "&"])
    
    separator = secrets.choice(separators)
    password = separator.join(processed_words)
    
    # Add numbers if requested
    if params.include_numbers:
        # Add random numbers at various positions
        num_digits = secrets.randbelow(3) + 2  # 2-4 digits
        numbers = "".join(secrets.choice(DIGITS) for _ in range(num_digits))
        
        # Decide where to put numbers
        position = secrets.randbelow(3)
        if position == 0:
            password = numbers + password
        elif position == 1:
            password = password + numbers
        else:
            # Insert in middle
            mid = len(password) // 2
            password = password[:mid] + numbers + password[mid:]
    
    # Add special character if requested and not already present
    if params.include_special and not any(c in SPECIAL for c in password):
        special = secrets.choice(SPECIAL)
        position = secrets.randbelow(3)
        if position == 0:
            password = special + password
        elif position == 1:
            password = password + special
        else:
            mid = len(password) // 2
            password = password[:mid] + special + password[mid:]
    
    strength, score, feedback = calculate_strength(password)
    
    return PasswordResponse(
        password=password,
        strength=strength,
        strength_score=score,
        feedback=feedback
    )


@app.post("/check-strength", response_model=PasswordResponse)
async def check_strength(password: str = fastapi.Body(..., embed=True)) -> PasswordResponse:
    """Check the strength of an existing password"""
    
    strength, score, feedback = calculate_strength(password)
    
    return PasswordResponse(
        password="",  # Don't return the password back
        strength=strength,
        strength_score=score,
        feedback=feedback
    )
