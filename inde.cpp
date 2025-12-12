// Online C++ compiler to run C++ program online
#include <bits/stdc++.h>
using namespace std;

bool ispalind(string &s){
    int st = 0;
    int e = s.size()-1;
    
    while(st<=e){
        if(s[st]!=s[e]){
            return false;
        }
        else {
            st++;
            e--;
        }
    }
        return true;
}
int main() {
    string s;
    getline(cin,s);
    
    if(ispalind(s)){
        cout<<"p";
    }
    else cout<<"np";
    
    return 0;
}