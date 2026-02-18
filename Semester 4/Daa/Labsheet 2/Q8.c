#include <stdio.h>

long long comp = 0;

void merge(int a[], int l, int m, int r)
{
    int i=l, j=m+1, k=0, t[r-l+1];

    while(i<=m && j<=r)
    {
        comp++;
        t[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    }
    while(i<=m) t[k++] = a[i++];
    while(j<=r) t[k++] = a[j++];

    for(i=l,k=0;i<=r;i++,k++) a[i] = t[k];
}

void mergeSort(int a[], int l, int r)
{
    if(l < r)
    {
        int m = (l+r)/2;
        mergeSort(a,l,m);
        mergeSort(a,m+1,r);
        merge(a,l,m,r);
    }
}

int main()
{
    int n;
    printf("Enter n: ");
    scanf("%d",&n);

    int a[n];
    printf("Enter elements:\n");
    for(int i=0;i<n;i++) scanf("%d",&a[i]);

    mergeSort(a,0,n-1);

    printf("Sorted Array:\n");
    for(int i=0;i<n;i++) printf("%d ",a[i]);

    printf("\nTotal Comparisons = %lld", comp);
    return 0;
}
