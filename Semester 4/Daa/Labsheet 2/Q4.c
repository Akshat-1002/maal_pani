#include<stdio.h>
int sum(int a[], int n)
{
  if(n == 0) return 0;
  return a[n-1] + sum(a, n-1);
}
int main()
{
  int a[] = {5,2,9,1,6}, n = 5;
  printf("sum = %d", sum (a,n));
  return 0;
}
