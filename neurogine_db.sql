-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 13, 2026 at 02:28 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `neurogine_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `category`
--

CREATE TABLE `category` (
  `id` bigint(20) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `category`
--

INSERT INTO `category` (`id`, `description`, `name`, `image_url`) VALUES
(1, 'Enables businesses to accept payments securely and seamlessly via a range of payment types, whether it is cards, QR or eWallets', 'nMerchant', NULL),
(2, 'Allow merchants to accept payments on their own mobile devices from contactless cards, mobile wallets and even wear', 'n2Tap', NULL),
(3, 'Mobile and internet banking platform, enables banking at ease with connectivity to your bank core banking platform.', 'nBank', NULL),
(4, 'Virtual cards at your mobile phone. Eliminating the need of physical cards in your pocket. Manage all your cards at your fingertips.', 'nCard', NULL),
(5, 'Creating digital ID with security. Tokenization can be used to protect sensitive data for used in Digital ID with blockchain and etc.', 'nToken', NULL),
(6, 'nURL is a tool powered by Neurogine, that transforms long URLs to shorter URLs, creating short & memorable links in just seconds.', 'nURL', NULL),
(7, 'Whitelabel Music app with your own branding, and contents. Manages your business of music at better revenues.', 'nMusic', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `product`
--

CREATE TABLE `product` (
  `id` bigint(20) NOT NULL,
  `category` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `price` double NOT NULL,
  `stock` int(11) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `category_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product`
--

INSERT INTO `product` (`id`, `category`, `name`, `price`, `stock`, `description`, `category_id`) VALUES
(5, NULL, 'Mobile Banking Platform', 100, 99, 'Mobile and internet banking with core banking integration', NULL),
(6, NULL, 'Internet Banking Suite', 100, 99, 'Secure web banking for customers', NULL),
(7, NULL, 'Banking API Gateway', 100, 99, 'API connectivity for core banking systems', 1),
(11, NULL, 'Virtual Cards', 100, 99, 'Virtual cards on your mobile phone', 2),
(12, NULL, 'Card Management', 100, 99, 'Manage all cards at your fingertips', 2),
(13, NULL, 'Secure Card Issuance', 100, 99, 'End-to-end card issuing platform', 2),
(14, NULL, 'Digital ID Tokenization', 100, 99, 'Secure digital identity via blockchain', 3),
(15, NULL, 'Data Token Vault', 100, 99, 'Protect sensitive data using tokens', 3),
(16, NULL, 'Blockchain Identity', 100, 99, 'Decentralized digital identity solution', 3),
(20, NULL, 'Short URL Generator', 100, 99, 'Create short & memorable URLs', 4),
(21, NULL, 'Payment Links', 100, 99, 'Generate links for payments', 4),
(22, NULL, 'Analytics URLs', 100, 99, 'Track clicks and engagement', 4),
(23, NULL, 'Music Streaming Platform', 100, 99, 'White-label music app', 5),
(24, NULL, 'Artist Payout System', 100, 99, 'Automated artist revenue payouts', 5),
(25, NULL, 'Content Monetization', 100, 99, 'Monetize music content efficiently', 5),
(26, NULL, 'Card Payments', 100, 99, 'Accept card payments securely', 6),
(27, NULL, 'QR Payments', 100, 99, 'Accept QR-based payments', 6),
(28, NULL, 'eWallet Integration', 100, 99, 'Support major eWallets', 6),
(29, NULL, 'Android Tap to Pay', 100, 99, 'Accept contactless payments on Android', 7),
(30, NULL, 'Wearable Payments', 100, 99, 'Tap payments via wearables', NULL),
(35, NULL, 'Banking API Gateway 2', 100, 99, 'Test', 1);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(255) DEFAULT NULL,
  `username` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `password`, `role`, `username`) VALUES
(1, '$2a$10$Xsg7w0GYlUCREzwl0jUiHO822MhuhGCxwiVyLYd6amiTz1SCkG9EG', 'USER', 'admin'),
(2, '$2a$10$.RvKf9NqY1g/qbp6WUDKmOaHtdh.nKxDitkjXgqrQgn6PCjsGZhSy', 'USER', 'Ashwin'),
(3, '$2a$10$uA4y80psbIVxBC8dr82.du3FoyLvzfeBVgcAAK8Y2p808rEikrXgy', 'USER', 'Ashwin 2');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `category`
--
ALTER TABLE `category`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK46ccwnsi9409t36lurvtyljak` (`name`);

--
-- Indexes for table `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK1mtsbur82frn64de7balymq9s` (`category_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKr43af9ap4edm43mmtq01oddj6` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `category`
--
ALTER TABLE `category`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `product`
--
ALTER TABLE `product`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `product`
--
ALTER TABLE `product`
  ADD CONSTRAINT `FK1mtsbur82frn64de7balymq9s` FOREIGN KEY (`category_id`) REFERENCES `category` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
