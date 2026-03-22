from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from pymongo import MongoClient
from datetime import datetime
from pyfirmata2 import Arduino, util
import time
board = Arduino(Arduino.AUTODETECT)
it = util.Iterator(board)
it.start()
led = board.get_pin('d:7:o')
#time and date
now = datetime.now()
#mongo db datebase local connection
client = MongoClient("mongodb://localhost:27017/")
db = client["data_of_time"]
time_collection = db["time_data"]
#----- value colleciton from db----------
documents = time_collection.find().limit(5)

# Store in variables
values = []  # temporary list to hold values

for doc in documents:
    # You can customize this to just time or date-time as needed
    values.append({doc.get('time')})

# Assign to individual variables safely
value1 = str(values[0] if len(values) > 0 else "")
value2 = str(values[1] if len(values) > 1 else "")
value3 = str(values[2] if len(values) > 2 else "")
value4 = str(values[3] if len(values) > 3 else "")
value5 = str(values[4] if len(values) > 4 else "")

def get_initial_data(request):
    # Five sets of sample data
    initial_data = {
        "set1": {"time":value1},
        "set2": {"time":value2},
        "set3": {"time":value3},
        "set4": {"time":value4},
        "set5": {"time":value5},
    }
    return JsonResponse(initial_data)
#---------------------------------------------------------------------


@csrf_exempt  
def button_clicked(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        if data['command'] =='on':
            led.write(1)
        elif data['command'] =='off':
            led.write(0)
        print("Button clicked with data:", data)
        print(data['command'])
        time_collection = db["time_data"]
        time_collection.insert_one({
                "date": f"{now.date()}",
                "time": f"{now.time()}"
            })
        print("message added")
        return JsonResponse({'message': 'Button click received!'})