awk '{print $1, $2}' consumo.txt
awk '{soma += $2} END {print "Total MB:", soma}' consumo.txt
