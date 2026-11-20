package cn.edu.xmu.javaee.order.log;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface AppLogRepository extends MongoRepository<AppLogDocument, String> {
}
