#include <stdio.h>
{
  int main()
int n, count = 0;
printf("Enter n:");
scanf("%d", &n);
for(int i = 1; i <= n; i++)
{
count++;
}
printf("Total opertions = %d", count);
return 0;
}