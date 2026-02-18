class Device {
 String name;
 boolean isOn;
 Device(String n, boolean s) {
 name = n;
 isOn = s;
 }
 void show() {
 System.out.println(name + " is " + (isOn ? "ON" :
"OFF"));
 }
}
public class HomeApp {
 public static void main(String[] args) {
 Device d1 = new Device("Smart Light", true);
 Device d2 = new Device("AC Unit", false);
 d1.show();
 d2.show();
 }
} 
