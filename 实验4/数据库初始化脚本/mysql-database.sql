-- 数据库用户密码已替换为占位符，使用前自行修改。
CREATE DATABASE IF NOT EXISTS oomall_demo;

CREATE USER 'demouser'@'localhost' IDENTIFIED BY '******';
CREATE USER 'demouser'@'%' IDENTIFIED BY '******';

GRANT ALL ON oomall_demo.* TO 'demouser'@'localhost';
GRANT ALL ON oomall_demo.* TO 'demouser'@'%';
GRANT PROCESS ON *.* TO 'demouser'@'%';

FLUSH PRIVILEGES;