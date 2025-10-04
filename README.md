## Short description
This is a microservice that acts as a catching and validation middleware that connects the frontend
with the fastapi microservice that processes geo coordinates


## docker usage 
```
docker build -t "nest-interview:local" .
docker run -d --network host nest-interview:local 
```
