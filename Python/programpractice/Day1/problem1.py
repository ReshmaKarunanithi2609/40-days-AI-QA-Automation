a = [3, 8, 5, 12, 7, 4]
b=[]
Total=0;
for num in a:
    if num%2 == 0:
        b.append(num)
        Total= Total + num
print(b)
print(Total)