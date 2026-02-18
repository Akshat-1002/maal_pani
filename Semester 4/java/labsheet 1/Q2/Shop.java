class Product {
 double price;
 Product(double p) { price = p; }
 void printTotal(double tax) {
 System.out.println("Final Price: " + (price + price *
tax));
 }
}
public class Shop {
 public static void main(String[] args) {
 Product electronics = new Product(1000);
 Product clothing = new Product(500);
 electronics.printTotal(0.18);
 clothing.printTotal(0.05);
 }
} 
