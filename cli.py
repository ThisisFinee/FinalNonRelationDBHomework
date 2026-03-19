from pymongo import MongoClient
from datetime import datetime

client = MongoClient("mongodb://localhost:27017")
db = client["university"]

def add_student():
    data = {
        "studentNumber": input("Student number: "),
        "firstName": input("First name: "),
        "lastName": input("Last name: "),
        "email": input("Email: "),
        "group": input("Group: "),
        "faculty": input("Faculty: "),
        "enrollmentYear": int(input("Year: ")),
        "isActive": True
    }
    db.student.insert_one(data)
    print("Student added")


def list_students():
    for s in db.student.find().limit(10):
        print(s)


def enroll_student():
    student_id = input("Student ID: ")
    course_id = input("CourseOffering ID: ")

    db.enrollment.insert_one({
        "studentId": student_id,
        "courseOfferingId": course_id,
        "enrolledAt": datetime.now(datetime.timezone.utc),
        "status": "active"
    })
    print("Enrolled")


def menu():
    while True:
        print("\n1. Add student")
        print("2. List students")
        print("3. Enroll student")
        print("4. Exit")

        choice = input("Choose: ")

        if choice == "1":
            add_student()
        elif choice == "2":
            list_students()
        elif choice == "3":
            enroll_student()
        else:
            break


if __name__ == "__main__":
    menu()