def risk_label(probability: float) -> str:
    """
    Converts probability into human-readable risk levels.
    """
    if probability >= 0.75:
        return "Very High Risk"
    elif probability >= 0.5:
        return "High Risk"
    elif probability >= 0.3:
        return "Moderate Risk"
    else:
        return "Low Risk"


def clip_probability(probability: float, max_value: float = 0.95) -> float:
    """
    Prevents overconfident predictions (e.g., 100%).
    """
    return min(probability, max_value)
