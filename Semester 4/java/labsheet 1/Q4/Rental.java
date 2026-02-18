class Vehicle {
    public void start() {
        System.out.println("Vehicle Started");
    }
}

class Car extends Vehicle {
    String model;

    Car(String m) {
        model = m;
    }
}

public class Rental {
    public static void main(String[] args) {
        Car c1 = new Car("Tesla");
        c1.start();
    }
}
