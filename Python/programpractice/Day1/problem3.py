'''
Count vowels: Count the vowels in "reshma is good girl".
Expected: 5.
'''
text="reshma is good girl"
count=0
for letter in text.lower():
    if letter in "oodg":
        count=count+1
print(count)