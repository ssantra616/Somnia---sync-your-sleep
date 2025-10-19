from django.shortcuts import render

def home(request):
    return render(request, "core/home.html")

def getting_started(request):
    return render(request, "core/getting_started.html")

def create(request):
    # You can pass steps/state later; for now render first question
    return render(request, "core/create.html")

# ...
def dashboard(request):
    ctx = {
        "user_name": "User",
        "sleep_score": 93,
        "avg_sleep": "6hrs 5 minutes",
        "avg_temp": "71  F°",
        "recommendation": (
            "Your doing great! After analyzing your sleep, it is recommended "
            "that you increase the temperature for an improvement in your sleep."
        ),
        "moods": ["Sad", "Angry", "Happy", "Calm", "Upset"],
        "routine": [
            "Wake up at 7am",
            "Sleep Sounds at 9pm ( Connected to Amazon Music)",
        ],
    }
    return render(request, "core/dashboard.html", ctx)
