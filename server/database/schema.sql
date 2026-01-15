CREATE TABLE message (
  id int primary key auto_increment not null,
  user_name VARCHAR(150), 
  message varchar(500) not null unique,
  color VARCHAR(200)
);



