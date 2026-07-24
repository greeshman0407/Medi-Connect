import pymongo, json
c = pymongo.MongoClient('mongodb://localhost:27017/')
d = c['mediconnect']
ap = d.appointments.find_one({})
print(json.dumps(ap, default=str))
