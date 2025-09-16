CC=gcc
CFLAGS=-c

main: main.o is_odd.o
	$(CC) main.o is_odd.o -o main

main.o: main.c
	$(CC) $(CFLAGS) main.c

is_odd.o: is_odd.c
	$(CC) $(CFLAGS) is_odd.c

clean:
	rm -f *.o