### Command to run the PostgreSql database using docker
```
docker run -d \
  --name postgres-serieslist \
  -e POSTGRES_DB=serieslist \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -v postgres-serieslist-data:/var/lib/postgresql/data \
  -p 5432:5432 \
  --restart unless-stopped \
  postgres:15
```