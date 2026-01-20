#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    int secret, guess;

    srand(time(0));
    secret = rand() % 100 + 1;

    cout << "Guess a number between 1 and 100: ";
    cin >> guess;

    while (guess != secret) {
        if (guess >= secret - 10 && guess <= secret + 10)
            cout << "Hot!" << endl;
        else
            cout << "Cold" << endl;

        cout << "Enter number again: ";
        cin >> guess;
    }

    cout << "You guessed it right!" << endl;
    return 0;
}
