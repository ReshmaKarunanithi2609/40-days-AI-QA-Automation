#Dictionary
student={
    "name":"reshma",
    "age":"24"
}
print(student)
#new variable add
student["city"]="chennai"
student["state"]="TN"
print(student)
#del
del student["city"]
print(student)
#key, values,items
print(student.keys())
print(student.values())
print(student.items())
for key,values in student.items():
    print(key,values)