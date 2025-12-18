Part 1 - Just run things ffs 

5. Changing database easily

🌞 Prouver que ça run !

```powershell
PS C:\Users\natha\tp1-compose> docker ps
CONTAINER ID   IMAGE         COMMAND                  CREATED         STATUS         PORTS                                             NAMES
76f4c490e075   adminer       "entrypoint.sh docke…"   2 minutes ago   Up 2 minutes   0.0.0.0:8080->8080/tcp, [::]:8080->8080/tcp       tp1-compose-adminer-1
b766c17d1ba4   postgres:15   "docker-entrypoint.s…"   2 minutes ago   Up 2 minutes   5432/tcp                                          tp1-compose-db-1
dbd88c91689c   postgres:15   "docker-entrypoint.s…"   2 months ago    Up 3 hours     0.0.0.0:5432->5432/tcp, [::]:5432->5432/tcp       maets-backend-postgres-1
c7a3fb95762e   mongo:6       "docker-entrypoint.s…"   2 months ago    Up 3 hours     0.0.0.0:27017->27017/tcp, [::]:27017->27017/tcp   maets-backend-mongo-1
```

TP1 Part 2 : Dev environment

2. Dockerfile
```powershell
PS C:\Users\natha\Docker-TP-nathan\part2\1\app> docker ps
CONTAINER ID   IMAGE            COMMAND                  CREATED          STATUS          PORTS                                             NAMES
ba657f487925   shitty_app:1.0   "docker-entrypoint.s…"   11 seconds ago   Up 10 seconds   0.0.0.0:3000->3000/tcp, [::]:3000->3000/tcp       shitty_app_container
76f4c490e075   adminer          "entrypoint.sh docke…"   2 hours ago      Up 2 hours      0.0.0.0:8080->8080/tcp, [::]:8080->8080/tcp       tp1-compose-adminer-1
b766c17d1ba4   postgres:15      "docker-entrypoint.s…"   2 hours ago      Up 2 hours      5432/tcp                                          tp1-compose-db-1
dbd88c91689c   postgres:15      "docker-entrypoint.s…"   2 months ago     Up 4 hours      0.0.0.0:5432->5432/tcp, [::]:5432->5432/tcp       maets-backend-postgres-1
c7a3fb95762e   mongo:6          "docker-entrypoint.s…"   2 months ago     Up 4 hours      0.0.0.0:27017->27017/tcp, [::]:27017->27017/tcp   maets-backend-mongo-1
PS C:\Users\natha\Docker-TP-nathan\part2\1\app> docker logs shitty_app_container

> Shitty webapp for B3 Dev TP1@1.0.0 dev
> nodemon -L src/app.js

[nodemon] 3.1.11
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting `node src/app.js`
Server running at http://localhost:3000
PS C:\Users\natha\Docker-TP-nathan\part2\1\app> curl http://localhost:3000

    <!DOCTYPE html>
    <html>
      <head>
        <title>HTTP Cat</title>
        <style>
          body {
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: #f0f0f0;
          }
          img {
            max-width: 90vw;
            max-height: 90vh;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          }
        </style>
      </head>
      <body>
        <img src="https://http.cat/images/200.jpg" alt="HTTP Cat 200 - OK">
      </body>
    </html>

PS C:\Users\natha\Docker-TP-nathan\part2\1\app>
```
3. Hot reload pleaaaase

B. Do it


```powershell
PS C:\Users\natha\Docker-TP-nathan\part2\1\app> docker logs shitty_app_hot

> Shitty webapp for B3 Dev TP1@1.0.0 dev
> nodemon -L src/app.js

[nodemon] 3.1.11
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting `node src/app.js`
/app/src/app.js:39
res.send(`
^

ReferenceError: res is not defined
    at Object.<anonymous> (/app/src/app.js:39:1)
    at Module._compile (node:internal/modules/cjs/loader:1760:14)
    at Object..js (node:internal/modules/cjs/loader:1892:10)
    at Module.load (node:internal/modules/cjs/loader:1480:32)
    at Module._load (node:internal/modules/cjs/loader:1299:12)
    at TracingChannel.traceSync (node:diagnostics_channel:328:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:245:24)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v25.2.1
[nodemon] app crashed - waiting for file changes before starting...
[nodemon] restarting due to changes...
[nodemon] starting `node src/app.js`
Server running on port 3000
[nodemon] restarting due to changes...
[nodemon] starting `node src/app.js`
Server running on port 3000
[nodemon] restarting due to changes...
[nodemon] starting `node src/app.js`
/app/src/app.js:35
});
 ^

SyntaxError: missing ) after argument list
    at wrapSafe (node:internal/modules/cjs/loader:1691:18)
    at Module._compile (node:internal/modules/cjs/loader:1734:20)
    at Object..js (node:internal/modules/cjs/loader:1892:10)
    at Module.load (node:internal/modules/cjs/loader:1480:32)
    at Module._load (node:internal/modules/cjs/loader:1299:12)
    at TracingChannel.traceSync (node:diagnostics_channel:328:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:245:24)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v25.2.1
[nodemon] app crashed - waiting for file changes before starting...
[nodemon] restarting due to changes...
[nodemon] starting `node src/app.js`
Server running on port 3000
PS C:\Users\natha\Docker-TP-nathan\part2\1\app>
```



5. DB please : Il y a



        un docker ps qui montre les conteneurs actif

        un docker compose logs qui montre les logs de nos 3 conteneurs

        un curl vers la WebUI de PHPMyAdmin

        un curl vers la WebUI de la shitty_app_with_db


```powershell
PS C:\Users\natha\Docker-TP-nathan\part2\5> docker ps
CONTAINER ID   IMAGE        COMMAND                  CREATED          STATUS          PORTS                                         NAMES
213c602a9e54   5-app        "docker-entrypoint.s…"   28 seconds ago   Up 27 seconds   0.0.0.0:3000->3000/tcp, [::]:3000->3000/tcp   app
9b12e7ae6f1d   phpmyadmin   "/docker-entrypoint.…"   29 seconds ago   Up 28 seconds   0.0.0.0:8080->80/tcp, [::]:8080->80/tcp       5-pma-1
2922aed13559   mysql:8.4    "docker-entrypoint.s…"   29 seconds ago   Up 28 seconds   3306/tcp, 33060/tcp                           5-db-1
```
```powershell
PS C:\Users\natha\Docker-TP-nathan\part2\5> docker compose logs
db-1   | 2025-12-15 23:19:43+00:00 [Note] [Entrypoint]: Entrypoint script for MySQL Server 8.4.7-1.el9 started.
pma-1  | AH00558: apache2: Could not reliably determine the server's fully qualified domain name, using 172.24.0.3. Set the 'ServerName' directive globally to suppress this message
app    |
db-1   | 2025-12-15 23:19:44+00:00 [Note] [Entrypoint]: Switching to dedicated user 'mysql'
db-1   | 2025-12-15 23:19:44+00:00 [Note] [Entrypoint]: Entrypoint script for MySQL Server 8.4.7-1.el9 started.
db-1   | 2025-12-15 23:19:45+00:00 [Note] [Entrypoint]: Initializing database files
db-1   | 2025-12-15T23:19:45.319260Z 0 [System] [MY-015017] [Server] MySQL Server Initialization - start.
db-1   | 2025-12-15T23:19:45.321531Z 0 [System] [MY-013169] [Server] /usr/sbin/mysqld (mysqld 8.4.7) initializing of server in progress as process 81
db-1   | 2025-12-15T23:19:45.330447Z 1 [System] [MY-013576] [InnoDB] InnoDB initialization has started.
app    | > Shitty webapp for B3 Dev TP1@1.0.0 dev
app    | > nodemon src/app.js
app    |
app    | [nodemon] 3.1.11
app    | [nodemon] to restart at any time, enter `rs`
app    | [nodemon] watching path(s): *.*
app    | [nodemon] watching extensions: js,mjs,cjs,json
app    | [nodemon] starting `node src/app.js`
app    | Waiting for database... (1/30)
app    | Waiting for database... (2/30)
app    | Waiting for database... (3/30)
app    | Waiting for database... (4/30)
db-1   | 2025-12-15T23:19:45.840312Z 1 [System] [MY-013577] [InnoDB] InnoDB initialization has ended.
db-1   | 2025-12-15T23:19:47.197704Z 6 [Warning] [MY-010453] [Server] root@localhost is created with an empty password ! Please consider switching off the --initialize-insecure option.
db-1   | 2025-12-15T23:19:49.794549Z 0 [System] [MY-015018] [Server] MySQL Server Initialization - end.
db-1   | 2025-12-15 23:19:49+00:00 [Note] [Entrypoint]: Database files initialized
db-1   | 2025-12-15 23:19:49+00:00 [Note] [Entrypoint]: Starting temporary server
db-1   | 2025-12-15T23:19:49.867697Z 0 [System] [MY-015015] [Server] MySQL Server - start.
db-1   | 2025-12-15T23:19:50.118219Z 0 [System] [MY-010116] [Server] /usr/sbin/mysqld (mysqld 8.4.7) starting as process 122
db-1   | 2025-12-15T23:19:50.147341Z 1 [System] [MY-013576] [InnoDB] InnoDB initialization has started.
db-1   | 2025-12-15T23:19:50.526204Z 1 [System] [MY-013577] [InnoDB] InnoDB initialization has ended.
db-1   | 2025-12-15T23:19:50.894778Z 0 [Warning] [MY-010068] [Server] CA certificate ca.pem is self signed.
db-1   | 2025-12-15T23:19:50.894835Z 0 [System] [MY-013602] [Server] Channel mysql_main configured to support TLS. Encrypted connections are now supported for this channel.
db-1   | 2025-12-15T23:19:50.898990Z 0 [Warning] [MY-011810] [Server] Insecure configuration for --pid-file: Location '/var/run/mysqld' in the path is accessible to all OS users. Consider choosing a different directory.
db-1   | 2025-12-15T23:19:50.939848Z 0 [System] [MY-011323] [Server] X Plugin ready for connections. Socket: /var/run/mysqld/mysqlx.sock
db-1   | 2025-12-15T23:19:50.940040Z 0 [System] [MY-010931] [Server] /usr/sbin/mysqld: ready for connections. Version: '8.4.7'  socket: '/var/run/mysqld/mysqld.sock'  port: 0  MySQL Community Server - GPL.
app    | Waiting for database... (5/30)
app    | Waiting for database... (6/30)
app    | Waiting for database... (7/30)
app    | Database ready
app    | Server running on port 3000
pma-1  | AH00558: apache2: Could not reliably determine the server's fully qualified domain name, using 172.24.0.3. Set the 'ServerName' directive globally to suppress this message
pma-1  | [Mon Dec 15 23:19:44.350368 2025] [mpm_prefork:notice] [pid 1:tid 1] AH00163: Apache/2.4.65 (Debian) PHP/8.3.28 configured -- resuming normal operations
pma-1  | [Mon Dec 15 23:19:44.350613 2025] [core:notice] [pid 1:tid 1] AH00094: Command line: 'apache2 -D FOREGROUND'
db-1   | 2025-12-15 23:19:50+00:00 [Note] [Entrypoint]: Temporary server started.
db-1   | '/var/lib/mysql/mysql.sock' -> '/var/run/mysqld/mysqld.sock'
db-1   | Warning: Unable to load '/usr/share/zoneinfo/iso3166.tab' as time zone. Skipping it.
db-1   | Warning: Unable to load '/usr/share/zoneinfo/leap-seconds.list' as time zone. Skipping it.
db-1   | Warning: Unable to load '/usr/share/zoneinfo/leapseconds' as time zone. Skipping it.
db-1   | Warning: Unable to load '/usr/share/zoneinfo/tzdata.zi' as time zone. Skipping it.
db-1   | Warning: Unable to load '/usr/share/zoneinfo/zone.tab' as time zone. Skipping it.
db-1   | Warning: Unable to load '/usr/share/zoneinfo/zone1970.tab' as time zone. Skipping it.
db-1   | 2025-12-15 23:19:54+00:00 [Note] [Entrypoint]: Creating database app_db
db-1   |
db-1   | 2025-12-15 23:19:54+00:00 [Note] [Entrypoint]: Stopping temporary server
db-1   | 2025-12-15T23:19:54.755512Z 11 [System] [MY-013172] [Server] Received SHUTDOWN from user root. Shutting down mysqld (Version: 8.4.7).
db-1   | 2025-12-15T23:19:56.263921Z 0 [System] [MY-010910] [Server] /usr/sbin/mysqld: Shutdown complete (mysqld 8.4.7)  MySQL Community Server - GPL.
db-1   | 2025-12-15T23:19:56.263965Z 0 [System] [MY-015016] [Server] MySQL Server - end.
db-1   | 2025-12-15 23:19:56+00:00 [Note] [Entrypoint]: Temporary server stopped
db-1   |
db-1   | 2025-12-15 23:19:56+00:00 [Note] [Entrypoint]: MySQL init process done. Ready for start up.
db-1   |
db-1   | 2025-12-15T23:19:56.783758Z 0 [System] [MY-015015] [Server] MySQL Server - start.
db-1   | 2025-12-15T23:19:57.002247Z 0 [System] [MY-010116] [Server] /usr/sbin/mysqld (mysqld 8.4.7) starting as process 1
db-1   | 2025-12-15T23:19:57.018915Z 1 [System] [MY-013576] [InnoDB] InnoDB initialization has started.
db-1   | 2025-12-15T23:19:57.337698Z 1 [System] [MY-013577] [InnoDB] InnoDB initialization has ended.
db-1   | 2025-12-15T23:19:57.675954Z 0 [Warning] [MY-010068] [Server] CA certificate ca.pem is self signed.
db-1   | 2025-12-15T23:19:57.676008Z 0 [System] [MY-013602] [Server] Channel mysql_main configured to support TLS. Encrypted connections are now supported for this channel.
db-1   | 2025-12-15T23:19:57.678753Z 0 [Warning] [MY-011810] [Server] Insecure configuration for --pid-file: Location '/var/run/mysqld' in the path is accessible to all OS users. Consider choosing a different directory.
db-1   | 2025-12-15T23:19:57.703015Z 0 [System] [MY-011323] [Server] X Plugin ready for connections. Bind-address: '::' port: 33060, socket: /var/run/mysqld/mysqlx.sock
db-1   | 2025-12-15T23:19:57.703176Z 0 [System] [MY-010931] [Server] /usr/sbin/mysqld: ready for connections. Version: '8.4.7'  socket: '/var/run/mysqld/mysqld.sock'  port: 3306  MySQL Community Server - GPL.
```

```powershell
PS C:\Users\natha\Docker-TP-nathan\part2\5> curl http://localhost:8080
<!doctype html>
<html lang="en" dir="ltr">
<head>
```

```powershell
PS C:\Users\natha\Docker-TP-nathan\part2\5> curl http://localhost:3000

    <h1>Simple DB App</h1>
      <img src="https://http.cat/images/200.jpg" alt="HTTP Cat 200 - OK">
    <h2>Add User</h2>
    <form method="POST" action="/add">
      <input type="text" name="pseudo" placeholder="Enter pseudo" required>
      <button>Add</button>
    </form>

    <h2>Users (0)</h2>
    <ul><p>No users yet</p></ul>

    <style>
      body { font-family: Arial; padding: 20px; }
      input { padding: 8px; margin-right: 10px; }
      button { padding: 8px 15px; }
      ul { list-style: none; padding: 0; }
      li { padding: 5px; background: #f0f0f0; margin: 5px 0; }
    </style>
```

Part 3 - Measuring 

2. Let's go

C. Run this
```powershell
PS C:\Users\natha\Docker-TP-nathan\part3\2> curl http://localhost:3000

      <h1>Simple DB App</h1>
      <img src="https://http.cat/images/200.jpg">
      <h2>Add User</h2>
      <form method="POST" action="/add">
        <input type="text" name="pseudo" required>
        <button>Add</button>
      </form>
      <h2>Users (0)</h2>
      <ul><p>No users yet</p></ul>

PS C:\Users\natha\Docker-TP-nathan\part3\2> curl http://localhost:8000
<!DOCTYPE html>
<html lang="en-US">
  <head>

    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
    <meta name="viewport" content="width=device-width" />
    <meta name="theme-color" content="#000" />

    <title>Grafana</title>
    ```