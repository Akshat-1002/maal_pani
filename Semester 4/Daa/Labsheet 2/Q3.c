#include <stdio.h>

struct Pair { int mn, mx; };

struct Pair minmax(int a[], int l, int r){
    struct Pair p, left, right;

    if(l == r) { p.mn = p.mx = a[l]; return p; }

    int m = (l + r) / 2;
    left = minmax(a, l, m);
    right = minmax(a, m+1, r);

    p.mn = (left.mn < right.mn) ? left.mn : right.mn;
    p.mx = (left.mx > right.mx) ? left.mx : right.mx;

    return p;
}

int main(){
    int a[] = {5, 2, 9, 1, 6}, n = 5;
    struct Pair ans = minmax(a, 0, n-1);

    printf("Min = %d\nMax = %d", ans.mn, ans.mx);
    return 0;
}
