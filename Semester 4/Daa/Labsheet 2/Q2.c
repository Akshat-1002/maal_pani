#include <stdio.h>

void swap(int *a,int *b){int t=*a;*a=*b;*b=t;}

int part(int a[],int l,int h){
    int p=a[h], i=l-1;
    for(int j=l;j<h;j++)
        if(a[j]<p) swap(&a[++i],&a[j]);
    swap(&a[i+1],&a[h]);
    return i+1;
}

void quick(int a[],int l,int h){
    if(l<h){
        int pi=part(a,l,h);
        quick(a,l,pi-1);
        quick(a,pi+1,h);
    }
}

int main(){
    int a[]={5,2,9,1,6}, n=5;
    quick(a,0,n-1);
    for(int i=0;i<n;i++) printf("%d ",a[i]);
    return 0;
}
