class a:
    def __init__(self):
        self.__name="shubham"
        self.__age=23

    def setter (self,name,age):

        self.__name=name
        self.__age=age

    
    def getter (self):
        return self.__name ,self.__age
    

a1=a()
a1.setter("shubham",23)
res1 =a1.getter()
print(res1)
        