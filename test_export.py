import requests
import json

# Test Excel export
print("=== Testing Excel Export ===")
try:
    data = [
        {"Site": "Ennore", "Vendor Base": 0.95, "Capex": 450, "Manpower/Skill": 0.9},
        {"Site": "Hosur", "Vendor Base": 0.90, "Capex": 520, "Manpower/Skill": 0.85}
    ]
    r = requests.post("http://127.0.0.1:8000/export/analytics", json={"data": data})
    print(f"Status: {r.status_code}")
    print(f"Content-Type: {r.headers.get('content-type')}")
    print(f"Size: {len(r.content)} bytes")
    if r.status_code != 200:
        print(f"Error: {r.text}")
except Exception as e:
    print(f"Error: {e}")

# Test PDF export
print("\n=== Testing PDF Export ===")
try:
    r = requests.get("http://127.0.0.1:8000/export/pdf")
    print(f"Status: {r.status_code}")
    print(f"Content-Type: {r.headers.get('content-type')}")
    print(f"Size: {len(r.content)} bytes")
    if r.status_code != 200:
        print(f"Error: {r.text}")
except Exception as e:
    print(f"Error: {e}")

# Test with empty data (this is what the frontend likely sends)
print("\n=== Testing Excel Export with Empty Data ===")
try:
    r = requests.post("http://127.0.0.1:8000/export/analytics", json={"data": []})
    print(f"Status: {r.status_code}")
    print(f"Content-Type: {r.headers.get('content-type')}")
    print(f"Size: {len(r.content)} bytes")
    if r.status_code != 200:
        print(f"Error: {r.text}")
except Exception as e:
    print(f"Error: {e}")
