
#Write a program to print numbers from 1 to 20 using a for loop.

for i in  range(1,21):
    print(i)

for r in range(1,6):
    print(r)
  

#Print even numbers from 2 to 20.

for i in range(2,21,2):
    print(i)

#Print odd numbers from 1 to 19.
for i in range(1,20,2):
    print(i)
    
#Print numbers from 10 to 1 (reverse order).

for i in range(10,1,-1):
    print(i)

    
#Print multiples of 5 from 5 to 50.

for i in range(5,55,5):
    print(i)
#Write a program to print numbers from 1 to 10 using a while loop.

a =1
while(a<=10):
    print(a)
    a+=1
    
#Print numbers from 20 to 1.
b=20 
while(b>=1):
    print(b)
    b-=1
    
#Print odd numbers from 1 to 19.
b=1
while(b<=19):
    print(b)
    b+=2
    
#Find the sum of numbers from 1 to 10.
a=1
total=0
while a<=10:
    total+=a
    a+=1
    
print(total)

#Print the multiplication table of 5.
a=5
while a<=50:
    print(a)
    a+=5
    
#break
for i in range(1,9):
    if i==6:
        break
        i+=1
    print(i)
#contiue problem
for i in range(1,10):
    if i==5:
        continue
        i+=1
    print(i)



    