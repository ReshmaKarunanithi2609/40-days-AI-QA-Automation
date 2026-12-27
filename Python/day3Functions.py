#python function
def res():
    print("reshma")
res()
#functions with parameters
def res(a,b):
    return a+b
answer = res(10,20)
print(answer)
#return and console
def a_1(a,b):
    print(a,b)
def b_1(a,b):
    return(a+b)
a_1(1,2)
ab=b_1(2,3)
print(ab*2)

a ="reshma"
def b():
    message="message"
    print(message)
    print(a)
b()

#default value
def resh(name,greeting="hello"):
    print(name,greeting)
resh("reshma")
resh("reshma","hi")

#keywords aruguments
def name(name,myname):
    print(f"hi {name} this is {myname}")
name(name="reshma",myname="race")

