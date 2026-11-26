chmod 600 .env id_rsa
chmod 644 nginx.conf
stat -c "%a %n" .env id_rsa nginx.conf
