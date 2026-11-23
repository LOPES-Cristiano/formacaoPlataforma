chmod 600 chave.pem
chmod 755 deploy.sh
stat -c "%a %A %n" chave.pem deploy.sh
