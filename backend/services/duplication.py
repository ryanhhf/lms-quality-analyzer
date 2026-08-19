import math
from collections import Counter
import re

def get_cosine_similarity(text1: str, text2: str) -> float:
    # A simple bag-of-words cosine similarity for demonstration
    WORD = re.compile(r"\w+")

    def text_to_vector(text):
        words = WORD.findall(text.lower())
        return Counter(words)

    vector1 = text_to_vector(text1)
    vector2 = text_to_vector(text2)

    intersection = set(vector1.keys()) & set(vector2.keys())
    numerator = sum([vector1[x] * vector2[x] for x in intersection])

    sum1 = sum([vector1[x] ** 2 for x in list(vector1.keys())])
    sum2 = sum([vector2[x] ** 2 for x in list(vector2.keys())])
    denominator = math.sqrt(sum1) * math.sqrt(sum2)

    if not denominator:
        return 0.0
    else:
        return float(numerator) / denominator

def analyze_duplication(text: str, database_texts: list[str] = []) -> dict:
    # In a real scenario, compare with a database of previous uploads
    # For now, we return a mock value
    max_sim = 0.0
    for db_text in database_texts:
        sim = get_cosine_similarity(text, db_text)
        if sim > max_sim:
            max_sim = sim
            
    flagged = max_sim > 0.8
    
    return {
        "max_similarity_score": round(max_sim, 2),
        "flagged_for_duplication": flagged
    }
