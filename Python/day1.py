"""
age=24
name="reshma"
print(age,name);
#using input variales
age=int(input("enter the your age:"))
name=str(input("enter the name:"))
#calculate birth age
born_year=int(input("enter the your born_year:"))
current_year =2026
your_name=current_year-born_year
print(your_name)

#list problem
fruits=['mango','apple','orange','guvi']
print(fruits)
fruits.append('banana')
fruits[2]='banana'
print(fruits)
fruits.remove('mango')
fruits.pop(2)
print(len(fruits))
print(fruits)

#turple
fruits=("mango","apple","grapes","pineapple","banana")
print(fruits)
print(len(fruits))
print(fruits[0],fruits[4])


#set

number={10,20,30,40,50,60}
print(len(number))
print(number)
number.add(70)
number.remove(20)
print(len(number))
print(number)




#dictionary
Student = {
    "name":"reshma",
    "age":25,
    "city":"chennai"


}
print(Student["name"])
Student.update({"course":"CSE"})
print(Student["course"])

print(Student)

#Typecasting

a="250"
b=int(a)
print(type(a))
print(type(b))
"""

name=str(input("enter your name:"))
sub_1=int(input("enter your sub_1:"))
sub_2=int(input("enter your sub_2:"))
sub_3=int(input("enter your sub_3:"))
Total=sub_1+sub_2+sub_3
Totalsubjects=3
average=Total/Totalsubjects

print(name)
print(Total)
print(average)