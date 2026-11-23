tail -n 3 usuarios.csv | cut -d "," -f 2 | tr 'A-Z' 'a-z'
