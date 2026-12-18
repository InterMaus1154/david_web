class Animal:
    def __init__(self, sound):
        self.sound = sound

    def playSound(self):
        print (self.sound)


class Dog(Animal):
    def __init__(self):
        super().__init__("I am a dog")

dog = Dog()
dog.playSound()