import pymongo

client = pymongo.MongoClient('mongodb://localhost:27017/')
db = client['mediconnect']

# Clear test data
result = db.users.delete_many({'email': {'$regex': 'test@mediconnect.app|TEST_.*@mediconnect.app'}})
print(f'Deleted {result.deleted_count} test users')

# Show remaining users
users = list(db.users.find({}, {'_id': 0, 'email': 1}))
print(f'Remaining users: {len(users)}')
for u in users:
    print(f'  - {u["email"]}')
