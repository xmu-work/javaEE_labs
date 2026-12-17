FROM swr.cn-north-4.myhuaweicloud.com/oomall-javaee/openjdk:21-alpine

WORKDIR /app

COPY target/productdemo-webflux-r2dbc-0.0.1-SNAPSHOT.jar /app/app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
