class Account {
 double balance;
 Account(double b) { balance = b; }
 void withdraw(double amt) {
 if (amt <= balance) balance -= amt;
 else System.out.println("Insufficient Balance");
 }
}
public class bank {
 public static void main(String[] args) {
 Account user1 = new Account(5000);
 user1.withdraw(1000);
 System.out.println("User1 Balance: " + user1.balance);
 }
} 
