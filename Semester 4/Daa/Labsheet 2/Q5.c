#include<stdio.h>
int binsearch(int a[], int l, int r, int key)
{
  if(l > r) return -1;
  int m = (l + r) / 2;
  if (a[m] == key) return m;
  else if (a[m] > key) return binsearch(a, l, m - 1, key);
  else return binsearch(a, m + 1, r, key);

}
int main()
{
  int a[] = {1,2,3,4,5,6,7,8,9}, n = 9, key = 6;
  int pos = binsearch(a, 0, n - 1, key);
  if (pos != -1) printf("Found at index %d", pos);
  else printf("Not Found");
  return 0;
}