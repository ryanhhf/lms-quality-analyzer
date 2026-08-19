import textstat
import spacy

try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    # If not downloaded yet
    pass

def analyze_readability(text: str) -> dict:
    if not text.strip():
        return {"error": "Empty text"}
        
    flesch_reading_ease = textstat.flesch_reading_ease(text)
    flesch_kincaid_grade = textstat.flesch_kincaid_grade(text)
    smog_index = textstat.smog_index(text)
    gunning_fog = textstat.gunning_fog(text)
    
    # Analyze complex sentences
    complex_sentences = []
    if 'nlp' in globals():
        doc = nlp(text)
        for sent in doc.sents:
            if textstat.gunning_fog(sent.text) > 12: # Threshold for complexity
                complex_sentences.append(sent.text)
                if len(complex_sentences) >= 5: # Limit for report
                    break
    
    return {
        "flesch_reading_ease": flesch_reading_ease,
        "flesch_kincaid_grade": flesch_kincaid_grade,
        "smog_index": smog_index,
        "gunning_fog": gunning_fog,
        "complex_sentences_sample": complex_sentences
    }
