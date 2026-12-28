#array
'''
a=["apple","orange","fruits"]
print(a)
print(a[1])#index value in array
print(len(a))#length of the array
a[2]="tea"
print(a)#changeing the value in array
a.append("grapphs")
print(a)#adding the value in array
a.pop()#removing the last element
print(a)
a.insert(0,"race")#inserting the specfic element
print(a)

a=[2,3,4,5,6,7]
for num in a:
    print(num)
doubled=[ num *2 for num in  a]
print(doubled)# doubled the values
bigger=[num for num in a if num>5]
print(bigger)

b= None
for num in a:
    if num>5:
        b=num
        break
print(b)

#Find the even numbers
#From [3, 8, 5, 12, 7, 4], put only the even numbers into a new list/array and print it.
a=[3,8,5,12,7,4]
b=[]
for num in a:
    if num%2==0:
        b.append(num)
print(b)
'''
#Return the larger number
#Write a function that takes two numbers and returns the larger one. For example, 12 and 9 should return 12.
def m(a,b):
    if(a>b):
        print(a)
    else:
        print(b)
m(12,9)

#Return the ood numbers
a=[2,3,4,5,6,7,7]
b=[]
for num in a:
    if num%2!=0:
        b.append(num)
print(b)
