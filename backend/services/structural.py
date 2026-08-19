import re

def analyze_structure(text: str, filename: str) -> dict:
    if not text.strip():
        return {"error": "Empty text"}

    issues = []
    score = 100

    # Basic heuristic: Check for headings or numbering
    heading_pattern = re.compile(r'^(#|\d+\.)\s+', re.MULTILINE)
    headings = heading_pattern.findall(text)
    
    if len(headings) == 0:
        issues.append("No clear headings or structure detected.")
        score -= 20

    # Check for unusually long paragraphs
    paragraphs = text.split('\n\n')
    long_paragraphs = [p for p in paragraphs if len(p.split()) > 150]
    if len(long_paragraphs) > 0:
        issues.append(f"Found {len(long_paragraphs)} overly long paragraphs (>150 words).")
        score -= min(30, len(long_paragraphs) * 5)

    return {
        "score": max(0, score),
        "issues": issues,
        "heading_count": len(headings),
        "paragraph_count": len(paragraphs)
    }
