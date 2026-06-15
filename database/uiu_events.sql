-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: uiu_events
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `events`
--

DROP TABLE IF EXISTS `events`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `events` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(150) NOT NULL,
  `description` text,
  `location` varchar(100) DEFAULT NULL,
  `event_date` datetime NOT NULL,
  `created_by` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `category` varchar(50) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `speaker` varchar(255) DEFAULT NULL,
  `capacity` int DEFAULT NULL,
  `duration` varchar(100) DEFAULT NULL,
  `eligibility` varchar(255) DEFAULT NULL,
  `rewards` varchar(255) DEFAULT NULL,
  `fee` decimal(10,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `created_by` (`created_by`),
  CONSTRAINT `events_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `students` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `events`
--

LOCK TABLES `events` WRITE;
/*!40000 ALTER TABLE `events` DISABLE KEYS */;
INSERT INTO `events` VALUES (2,'UIU Tech Fest 2026','A technology festival including programming contests, robotics showcase, gaming competitions, and AI workshops.','UIU Parmanent Campus','2026-06-14 20:00:00',20,'2026-05-28 20:12:05','Robotics','https://res.cloudinary.com/dwrlhz7iy/image/upload/v1781171301/v33nkwtl8v87k9rdkz0u.jpg',NULL,NULL,NULL,NULL,NULL,NULL),(3,'UIU EVENT','TESTING','UIU PERMANENT CAMPUS','2026-08-21 05:00:00',20,'2026-05-28 20:35:09','Tech Hacking & Innovation','https://res.cloudinary.com/dwrlhz7iy/image/upload/v1781171390/qroakampdjaiscoitvc0.jpg',NULL,NULL,NULL,NULL,NULL,NULL),(4,'UIU TECH','TESTING','UIU Campus','2026-07-28 02:00:00',20,'2026-05-28 20:39:12','Robotics',NULL,NULL,NULL,NULL,NULL,NULL,NULL),(5,'UIU DESIGN','TESTING','UIU CAMPUS','2026-09-23 14:00:00',20,'2026-05-28 21:00:56','Robotics',NULL,NULL,NULL,NULL,NULL,NULL,NULL),(15,'gbhdbb','hjjvvx hsj ','jhbvhkchbd h','2026-06-05 17:00:00',NULL,'2026-06-11 09:51:00','Academics & Research','https://res.cloudinary.com/dwrlhz7iy/image/upload/v1781505330/deipxsrwyaamfxxotcx6.jpg','Romiz (AI researcher)',120,'3 Hours','ALL UIU CSE','Certificate',0.00);
/*!40000 ALTER TABLE `events` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `guest_registrations`
--

DROP TABLE IF EXISTS `guest_registrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `guest_registrations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `date_of_birth` date NOT NULL,
  `national_id` varchar(50) NOT NULL,
  `institution` varchar(150) DEFAULT NULL,
  `emergency_contact_name` varchar(100) NOT NULL,
  `emergency_contact_phone` varchar(20) NOT NULL,
  `registered_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `guest_registrations`
--

LOCK TABLES `guest_registrations` WRITE;
/*!40000 ALTER TABLE `guest_registrations` DISABLE KEYS */;
INSERT INTO `guest_registrations` VALUES (10,'rahman','jjyfuwyjge23@gmail.com','01927537837','2001-12-12','15663890226574','East West University','ggudibhijnsg','01825574783','2026-06-13 06:32:35'),(11,'Maddison','gvsfgdbhj@gmail.com','01893786489','2001-12-12','01127477384','East West University','Mohsin','01927467381','2026-06-13 06:42:11'),(12,'Maddison','gvsfgdbhj@gmail.com','01893786489','2001-12-12','01127477384','East West University','Mohsin','01927467381','2026-06-13 06:47:23'),(13,'Mohsin','Lolipo@gmail.bd','01914947157','2001-06-06','0117264473894','East West University','Mollah Vai','01836723641','2026-06-13 06:51:27'),(14,'Madison','ggsyhsywggs@gmail.bd','09137273647','2001-04-05','173663827462','East West University','Mohsin','01736278431','2026-06-13 07:09:19'),(15,'Madison','gusdghush@gmail.bd','01827637281','2001-09-23','0183763728947','East West University','Mohsin','01873828375','2026-06-13 07:53:55'),(16,'Ismail','gbchsghxhn@gmail.bd','01982767377','2001-09-09','0872748378388','East West University','Bashir','01938477483','2026-06-13 08:01:31');
/*!40000 ALTER TABLE `guest_registrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `message` text,
  `is_read` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=82 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES (1,11,'? You successfully joined an event!',0,'2026-06-05 17:53:12'),(2,11,'? You successfully joined an event!',0,'2026-06-05 17:53:16'),(3,11,'? You successfully joined an event!',0,'2026-06-05 18:12:20'),(4,11,'? You successfully joined an event!',0,'2026-06-05 19:00:22'),(5,11,'? You successfully joined an event!',0,'2026-06-05 20:14:56'),(6,11,'? You successfully joined an event!',0,'2026-06-06 15:03:22'),(7,11,'? You successfully joined an event!',0,'2026-06-06 16:06:56'),(8,11,'? You successfully joined an event!',0,'2026-06-06 16:10:57'),(9,11,'? You successfully joined an event!',0,'2026-06-06 16:11:37'),(10,11,'? You successfully joined an event!',0,'2026-06-06 16:27:12'),(11,11,'? You successfully joined an event!',0,'2026-06-06 16:32:42'),(12,11,'? You successfully joined an event!',0,'2026-06-09 05:55:43'),(13,11,'? You successfully joined an event!',0,'2026-06-09 06:30:10'),(14,21,'? You successfully joined an event!',0,'2026-06-09 06:31:21'),(15,21,'? You successfully joined an event!',0,'2026-06-09 06:32:35'),(16,11,'? You successfully joined an event!',0,'2026-06-09 06:39:44'),(17,11,'? You successfully joined an event!',0,'2026-06-09 23:11:07'),(18,11,'? You successfully joined an event!',0,'2026-06-09 23:20:48'),(19,20,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(20,10,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(21,21,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(22,12,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(23,22,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(24,8,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(25,7,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(26,6,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(27,5,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(28,4,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(29,2,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(30,9,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(31,11,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(32,19,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(33,13,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(34,1,'? New Event: hioehden',0,'2026-06-11 04:16:57'),(50,20,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(51,10,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(52,21,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(53,12,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(54,22,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(55,8,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(56,7,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(57,6,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(58,5,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(59,4,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(60,2,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(61,9,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(62,11,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(63,19,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(64,13,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(65,1,'? New Event: hkahaskjbd',0,'2026-06-11 04:35:12'),(66,20,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(67,10,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(68,21,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(69,12,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(70,22,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(71,8,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(72,7,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(73,6,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(74,5,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(75,4,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(76,2,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(77,9,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(78,11,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(79,19,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(80,13,'? New Event: gbhdbb',0,'2026-06-11 09:51:00'),(81,1,'? New Event: gbhdbb',0,'2026-06-11 09:51:00');
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `registrations`
--

DROP TABLE IF EXISTS `registrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `registrations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `event_id` int NOT NULL,
  `registered_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_event` (`user_id`,`event_id`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `registrations`
--

LOCK TABLES `registrations` WRITE;
/*!40000 ALTER TABLE `registrations` DISABLE KEYS */;
INSERT INTO `registrations` VALUES (22,21,5,'2026-06-09 06:32:35'),(23,11,5,'2026-06-09 06:39:44'),(25,11,3,'2026-06-09 23:20:48');
/*!40000 ALTER TABLE `registrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `students`
--

DROP TABLE IF EXISTS `students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `students` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `student_id` varchar(50) NOT NULL,
  `department` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `role` varchar(20) DEFAULT 'student',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `students`
--

LOCK TABLES `students` WRITE;
/*!40000 ALTER TABLE `students` DISABLE KEYS */;
INSERT INTO `students` VALUES (1,'Test User','UIU123','CSE','test@gmail.com','123456','2026-05-25 17:02:03','student'),(2,'Imtiaj Shakawat','0112230189','CSE','imtiazshakawat219@gmail.com','March219','2026-05-25 22:14:30','student'),(4,'Imtiaj Shakawat','011230188','CSE','imtiazshakawat218@gmail.com','March210','2026-05-26 17:08:10','student'),(5,'imtiaj shakwat','0112230189','CSE','imtiazshakawat210@gmail.com','March210','2026-05-26 17:20:51','student'),(6,'hello','011230182','CSE','imtiazshakawat21@gmail.com','vgsyj123','2026-05-26 17:53:26','student'),(7,'imtuu','011223666','CSE','imtiazshakawat2@gmail.com','yssjdj8','2026-05-26 18:08:00','student'),(8,'Sanjed','1293782983','CSE','imtiazs219@gmail.com','gdhujeuol','2026-05-26 21:00:29','student'),(9,'Imtiaj ','011230189','CSE','imtiazshakawat9@bscse.uiu.ac.bd','August19','2026-05-27 10:40:50','student'),(10,'Adnan','011224365','CSE','Adnan1@bscse.uiu.ac.bd','2ybdd82gd6','2026-05-27 10:53:21','student'),(11,'Imtiaj Shakawat','0112230189','CSE','ishakawat223189@bscse.uiu.ac.bd','March19!','2026-05-27 15:22:23','student'),(12,'Chowdhury','0112230354','CSE','chowdhury@bscse.uiu.ac.bd','fw678iej8','2026-05-27 15:45:07','student'),(13,'Shaffat','0112230547','CSE','Shaffat45@bscse.uiu.ac.bd','gdubjejuj57','2026-05-27 16:06:54','student'),(19,'Shaffat','0112230544','CSE','Shaffat44@bscse.uiu.ac.bd','gdubjejuj5bf','2026-05-27 16:29:18','student'),(20,'Admin User','000000000','CSE','admin@uiu.ac.bd','123456','2026-05-28 02:24:49','admin'),(21,'Bitu roy','0112310176','cse','broy2310176@bscse.uiu.ac.bd','bitu123@','2026-06-09 06:26:36','student'),(22,'Durjoy Das','0112310177','cse','ddas2310177@bscse.uiu.ac.bd','Durjoy12@#','2026-06-09 06:34:30','student');
/*!40000 ALTER TABLE `students` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-15 22:24:05
