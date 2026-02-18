#include <stdio.h>

long long power(long long a, long long n)
{

    if(n == 0) return 1;
    long long half = power(a, n/2);
    if(n % 2 == 0) return half * half;
    return a * half * half;
}

int main()
{
    long long a, n;
    printf("Enter base and power: ");
    scanf("%lld%lld", &a, &n);

    printf("Result = %lld", power(a, n));
    return 0;
}
