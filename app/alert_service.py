def send_alert(message: str):
    print("\n================ ALERT =================")
    print(message)
    print("=======================================\n")


def format_alert(title, probability, actions):
    return f"""
🚨 {title} 🚨
Risk Probability : {probability * 100:.2f}%

Recommended Actions:
{actions}
"""


# ================= FLOOD ALERT =================
def flood_alert_handler(prediction: int, probability: float):
    if prediction == 1:
        message = format_alert(
            "FLOOD WARNING",
            probability,
            "- Inform local authorities\n"
            "- Prepare evacuation plans\n"
            "- Monitor water levels"
        )
        send_alert(message)


# ================= CYCLONE ALERT =================
def cyclone_alert_handler(prediction: int, probability: float):
    if prediction != 0:
        message = format_alert(
            "CYCLONE WARNING",
            probability,
            "- Secure loose objects\n"
            "- Follow evacuation advisories\n"
            "- Monitor weather bulletins"
        )
        send_alert(message)


# ================= EARTHQUAKE ALERT =================
def earthquake_alert_handler(prediction: int, probability: float):
    if prediction == 1:
        message = format_alert(
            "EARTHQUAKE WARNING",
            probability,
            "- Stay away from buildings\n"
            "- Follow emergency procedures\n"
            "- Monitor seismic alerts"
        )
        send_alert(message)
