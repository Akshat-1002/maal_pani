#include <stdio.h>

int main() 
{
    int A[2][2], B[2][2], C[2][2];

    printf("Enter 2x2 Matrix A:\n");
    for(int i=0;i<2;i++)
        for(int j=0;j<2;j++)
            scanf("%d",&A[i][j]);

    printf("Enter 2x2 Matrix B:\n");
    for(int i=0;i<2;i++)
        for(int j=0;j<2;j++)
            scanf("%d",&B[i][j]);

    int a=A[0][0], b=A[0][1], c=A[1][0], d=A[1][1];
    int e=B[0][0], f=B[0][1], g=B[1][0], h=B[1][1];

    int p1 = a*(f-h);
    int p2 = (a+b)*h;
    int p3 = (c+d)*e;
    int p4 = d*(g-e);
    int p5 = (a+d)*(e+h);
    int p6 = (b-d)*(g+h);
    int p7 = (a-c)*(e+f);

    C[0][0] = p5 + p4 - p2 + p6;
    C[0][1] = p1 + p2;
    C[1][0] = p3 + p4;
    C[1][1] = p1 + p5 - p3 - p7;

    printf("Result Matrix C:\n");
    for(int i=0;i<2;i++)
    {
        for(int j=0;j<2;j++)
            printf("%d ",C[i][j]);
        printf("\n");
    }

    return 0;
}
