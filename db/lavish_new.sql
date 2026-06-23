-- phpMyAdmin SQL Dump
-- version 5.0.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 26, 2025 at 08:13 AM
-- Server version: 10.4.14-MariaDB
-- PHP Version: 7.3.22

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `lavish_new`
--

-- --------------------------------------------------------

--
-- Table structure for table `add_to_cart`
--

CREATE TABLE `add_to_cart` (
  `cart_id` int(5) NOT NULL,
  `p_id` int(5) NOT NULL,
  `user_id` varchar(50) NOT NULL,
  `cart_quantity` int(11) NOT NULL DEFAULT 1,
  `cart_status` varchar(50) NOT NULL DEFAULT 'unordered'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `admin_login`
--

CREATE TABLE `admin_login` (
  `email` varchar(50) NOT NULL,
  `password` varchar(50) NOT NULL,
  `name` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `admin_login`
--

INSERT INTO `admin_login` (`email`, `password`, `name`) VALUES
('admin@gmail.com', 'admin', 'admin');

-- --------------------------------------------------------

--
-- Table structure for table `manage_category`
--

CREATE TABLE `manage_category` (
  `cat_id` int(5) NOT NULL,
  `category` varchar(50) NOT NULL,
  `cat_name` varchar(50) NOT NULL,
  `cat_desc` varchar(300) NOT NULL,
  `cat_status` int(2) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `manage_category`
--

INSERT INTO `manage_category` (`cat_id`, `category`, `cat_name`, `cat_desc`, `cat_status`) VALUES
(1, 'Men', 'Jackets', 'defdedewd', 1),
(2, 'Men', 'jeans', 'dqww', 1),
(3, 'Women', 'Jackets', 'gtrg', 1),
(4, 'Men', 'blazzer', 'frf3', 1),
(5, 'Women', 'T-Shirt', 'fsede', 1);

-- --------------------------------------------------------

--
-- Table structure for table `manage_product`
--

CREATE TABLE `manage_product` (
  `p_id` int(5) NOT NULL,
  `cat_id` int(5) NOT NULL,
  `p_name` varchar(50) NOT NULL,
  `p_discription` varchar(60) NOT NULL,
  `p_price` int(5) NOT NULL,
  `p_image` varchar(50) DEFAULT NULL,
  `p_image2` varchar(50) NOT NULL,
  `p_image3` varchar(50) NOT NULL,
  `p_colour` varchar(50) NOT NULL,
  `p_status` int(2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `manage_product`
--

INSERT INTO `manage_product` (`p_id`, `cat_id`, `p_name`, `p_discription`, `p_price`, `p_image`, `p_image2`, `p_image3`, `p_colour`, `p_status`) VALUES
(1, 2, 'Levis', 'it is for trendy', 300, '1742911769896-541006799-.webp', '1742911769899-215974552-.jpg', '1742911769908-462185239-.jpg', 'Black', 0),
(2, 3, 'Ahsan', 'it is for gnez', 500, '1742967410864-923983638-.jpg', '1742967410866-823481021-.webp', '1742967410869-652164769-.webp', 'Blue', 0);

-- --------------------------------------------------------

--
-- Table structure for table `manage_user`
--

CREATE TABLE `manage_user` (
  `user_id` int(5) NOT NULL,
  `user_name` varchar(50) NOT NULL,
  `user_pwd` varchar(50) NOT NULL,
  `user_email` varchar(50) NOT NULL,
  `user_address` varchar(50) NOT NULL,
  `user_number` int(10) NOT NULL,
  `user_status` int(2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `manage_user`
--

INSERT INTO `manage_user` (`user_id`, `user_name`, `user_pwd`, `user_email`, `user_address`, `user_number`, `user_status`) VALUES
(1, 'Vivek ', 'vp#12345', 'vivek@gmail.com', 'C-176 AVADH VIHAAR SOCIETY', 2147483647, 1),
(2, 'Abhishek', 'India@1a', 'm@m.com', 'Vdodar', 2147483647, 0),
(3, 'Rajesh', 'Test@123', 'aksmul501@gmail.com', 'Sneha Nagar', 2147483647, 0);

-- --------------------------------------------------------

--
-- Table structure for table `payment`
--

CREATE TABLE `payment` (
  `payment_id` int(5) NOT NULL,
  `order_id` varchar(15) NOT NULL,
  `p_id` int(5) NOT NULL,
  `user_id` varchar(50) NOT NULL,
  `payment_mode` varchar(50) NOT NULL,
  `qty` varchar(15) NOT NULL DEFAULT '1',
  `payment_amount` int(5) NOT NULL,
  `order_status` int(3) NOT NULL DEFAULT 1,
  `when_oredered` date NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `payment`
--

INSERT INTO `payment` (`payment_id`, `order_id`, `p_id`, `user_id`, `payment_mode`, `qty`, `payment_amount`, `order_status`, `when_oredered`) VALUES
(1, '793909', 1, 'aksmul501@gmil.com', '', '1', 800, 1, '2025-03-26'),
(2, '793909', 2, 'aksmul501@gmil.com', '', '1', 800, 1, '2025-03-26'),
(4, '902248', 3, 'm@m.com', '', '1', 800, 1, '2025-03-26'),
(5, '902248', 2, 'm@m.com', '', '2', 800, 1, '2025-03-26'),
(6, '902248', 1, 'm@m.com', '', '1', 800, 1, '2025-03-26');

-- --------------------------------------------------------

--
-- Table structure for table `product_order`
--

CREATE TABLE `product_order` (
  `order_id` int(5) NOT NULL,
  `p_id` int(5) NOT NULL,
  `user_id` varchar(50) NOT NULL,
  `final_id` varchar(10) NOT NULL,
  `payment_id` int(5) NOT NULL,
  `order_status` varchar(50) NOT NULL DEFAULT 'Order Placed',
  `order_date` date NOT NULL DEFAULT current_timestamp(),
  `order_time` time NOT NULL DEFAULT current_timestamp(),
  `order_quantity` int(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_staff`
--

CREATE TABLE `tbl_staff` (
  `sid` int(11) NOT NULL,
  `s_name` varchar(100) NOT NULL,
  `staff_mail` varchar(100) NOT NULL,
  `staff_pass` varchar(255) NOT NULL,
  `staff_mobile` varchar(15) NOT NULL,
  `address` text NOT NULL,
  `staff_status` int(5) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tbl_staff`
--

INSERT INTO `tbl_staff` (`sid`, `s_name`, `staff_mail`, `staff_pass`, `staff_mobile`, `address`, `staff_status`) VALUES
(1, 'Ramesh', 'aksmul501@gmail.com', '123456', '7418529630', 'Indira Nagar', 1);

-- --------------------------------------------------------

--
-- Table structure for table `wishlist`
--

CREATE TABLE `wishlist` (
  `wish_id` int(5) NOT NULL,
  `p_id` int(5) NOT NULL,
  `user_id` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `wishlist`
--

INSERT INTO `wishlist` (`wish_id`, `p_id`, `user_id`) VALUES
(1, 1, 'm@m.com');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `add_to_cart`
--
ALTER TABLE `add_to_cart`
  ADD PRIMARY KEY (`cart_id`);

--
-- Indexes for table `admin_login`
--
ALTER TABLE `admin_login`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `manage_category`
--
ALTER TABLE `manage_category`
  ADD PRIMARY KEY (`cat_id`);

--
-- Indexes for table `manage_product`
--
ALTER TABLE `manage_product`
  ADD PRIMARY KEY (`p_id`);

--
-- Indexes for table `manage_user`
--
ALTER TABLE `manage_user`
  ADD PRIMARY KEY (`user_id`);

--
-- Indexes for table `payment`
--
ALTER TABLE `payment`
  ADD PRIMARY KEY (`payment_id`);

--
-- Indexes for table `product_order`
--
ALTER TABLE `product_order`
  ADD PRIMARY KEY (`order_id`);

--
-- Indexes for table `tbl_staff`
--
ALTER TABLE `tbl_staff`
  ADD PRIMARY KEY (`sid`),
  ADD UNIQUE KEY `staff_mail` (`staff_mail`),
  ADD UNIQUE KEY `staff_mobile` (`staff_mobile`);

--
-- Indexes for table `wishlist`
--
ALTER TABLE `wishlist`
  ADD PRIMARY KEY (`wish_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `add_to_cart`
--
ALTER TABLE `add_to_cart`
  MODIFY `cart_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `manage_category`
--
ALTER TABLE `manage_category`
  MODIFY `cat_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `manage_product`
--
ALTER TABLE `manage_product`
  MODIFY `p_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `manage_user`
--
ALTER TABLE `manage_user`
  MODIFY `user_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `payment`
--
ALTER TABLE `payment`
  MODIFY `payment_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `product_order`
--
ALTER TABLE `product_order`
  MODIFY `order_id` int(5) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `tbl_staff`
--
ALTER TABLE `tbl_staff`
  MODIFY `sid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `wishlist`
--
ALTER TABLE `wishlist`
  MODIFY `wish_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
