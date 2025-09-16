#include "is_odd.h"
#include <stdio.h>

int main()
{
    int x;
    printf("enter an integer\n> ");
    scanf("%d", &x);

    if (is_odd(x))
    {
        printf("odd\n");
    }
    else
    {
        printf("even\n");
    }

    return 0;
}