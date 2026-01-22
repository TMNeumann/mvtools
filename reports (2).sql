-- phpMyAdmin SQL Dump
-- version 5.1.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 29-Nov-2022 às 17:36
-- Versão do servidor: 10.4.24-MariaDB
-- versão do PHP: 7.4.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `reports`
--

-- --------------------------------------------------------

--
-- Estrutura da tabela `favorites`
--

CREATE TABLE `favorites` (
  `id` int(11) NOT NULL,
  `user` int(11) DEFAULT NULL,
  `report` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Extraindo dados da tabela `favorites`
--

INSERT INTO `favorites` (`id`, `user`, `report`, `createdAt`, `updatedAt`) VALUES
(1, 1, 'evolucaoPorAtendimento', '2022-08-25 14:02:23', '2022-08-25 14:02:23'),
(2, 11, 'evolucaoPorAtendimento', '2022-08-25 15:14:59', '2022-08-25 15:14:59'),
(6, 14, 'evolucaoPorAtendimento', '2022-11-18 13:26:55', '2022-11-18 13:26:55');

-- --------------------------------------------------------

--
-- Estrutura da tabela `sections`
--

CREATE TABLE `sections` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `active` tinyint(1) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Extraindo dados da tabela `sections`
--

INSERT INTO `sections` (`id`, `name`, `description`, `active`, `createdAt`, `updatedAt`) VALUES
(1, 'Faturamento', 'Relatórios de Faturamento', 1, '2022-08-23 14:16:29', '2022-08-23 14:16:29');

-- --------------------------------------------------------

--
-- Estrutura da tabela `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `lastname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `sector` varchar(255) DEFAULT NULL,
  `resetID` varchar(255) DEFAULT NULL,
  `access` int(11) DEFAULT NULL,
  `active` tinyint(1) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Extraindo dados da tabela `users`
--

INSERT INTO `users` (`id`, `name`, `lastname`, `email`, `password`, `sector`, `resetID`, `access`, `active`, `createdAt`, `updatedAt`) VALUES
(1, 'Thyago', '', 'thyago.neumann@funbeca.com.br', 'sha1$4f683225$1$56c127cf9e606d4294a83b550b0ea621a235787f', NULL, '', 0, 1, '2022-05-12 18:42:39', '2022-11-25 18:26:49'),
(3, 'Rita', '', 'faturamento5@funbeca.com.br', '$2a$13$yXAxsB7ljwE6NTLLD2qWo.gZjOqnGMz9eu2vgOzKvKqHIkuG0o.e2', NULL, NULL, 2, 1, '2022-05-12 19:32:29', '2022-08-25 13:52:02'),
(4, 'Ricardo', '', 'aih@funbeca.com.br', '$2a$13$FI5x2MMoQi4t1HPC3ZDCIufNpdYRvgHyTIEaglEfgRsl1gAy4SyXe', NULL, NULL, 2, 1, '2022-05-12 19:33:05', '2022-08-25 13:52:14'),
(5, 'Dyene', '', 'faturamento3@funbeca.com.br', '$2a$13$0GeZ4HNJTk.xI9429nnx4eqRF/1KV1k9ehYsa77i0YhgvpEARFfZS', NULL, '', 2, 0, '2022-05-12 19:33:58', '2022-08-25 14:05:18'),
(6, 'Rosane', 'Borgert', 'rosane.borgert@funbeca.com.br', '$2a$13$N3RB4pxZrKVrBbZZBfrd6unmjQGMjFYBu3FMUko1MTRCFEjs8RrVi', 'Faturamento', '', 1, 1, '2022-05-12 19:34:47', '2022-11-25 18:35:25'),
(7, 'Joyce', '', 'joyce.henrickson@funbeca.com.br', '$2a$13$DM5ONBLiSHVRivCvYjnm1OTNc2.d/MNJpadWRCB1bBudj7oBGjK1u', NULL, '', 0, 1, '2022-05-16 11:07:48', '2022-08-29 12:35:13'),
(8, 'Marcelo', 'Kolbach', 'marcelo@funbeca.com.br', '$2a$13$.mvxyiRzBs6aaV3LSHLYt.xZAbrNgCCXIKdcmQA7xhzYi7lfH6XbG', 'Informática', '', 0, 1, '2022-05-16 11:08:23', '2022-11-22 10:59:19'),
(9, 'Mariana', 'Almeida', 'mariana.almeida@funbeca.com.br', 'sha1$96ea6da0$1$045fc37bd10a3e510cb9e0614b970cb7ac8cb76f', 'Bloco C', '', 2, 0, '2022-07-13 14:07:22', '2022-11-25 18:33:07'),
(10, 'Alana', 'Grund', 'alana.grund@funbeca.com.br', 'sha1$7d8ec765$1$b19592f076552502987457a5ca8bc05e7b9372a1', 'Bloco Cirúrgico', '', 2, 1, '2022-07-13 14:07:35', '2022-08-25 13:54:55'),
(11, 'uti', '', 'uti@funbeca.com.br', 'sha1$a215280c$1$6110951eb3a9b596f38cf85dae88b4e30e13088e', NULL, '', 2, 1, '2022-07-13 14:07:49', '2022-11-29 14:19:18'),
(12, 'Patricia', 'Ribeiro', 'patricia.ribeiro@funbeca.com.br', 'sha1$85b71da1$1$2be4d337b1ff551e1409266626c14a72ae236ead', 'Bloco A', '', 2, 1, '2022-07-13 14:08:58', '2022-11-28 19:44:53'),
(13, 'Maira', 'Silveira', 'maira.silveira@funbeca.com.br', 'sha1$594f5575$1$368ce6224c5196d545609ad6404667ba0293e804', 'Faturamento', '', 2, 1, '2022-07-13 14:09:11', '2022-08-25 13:54:01'),
(14, 'Teresa', 'Rodrigues Silva', 'teresarodriguessilva1969@gmail.com', 'sha1$8ff8506e$1$4afbbfc5569120017d17e467d55c51833d1af8e7', 'Bloco A', '', 2, 1, '2022-08-23 14:29:51', '2022-11-28 21:14:07'),
(15, 'Bruno', 'Pacheco', 'bruno.pacheco@funbeca.com.br', '$2a$13$UcqaopnDxEeNhTb1I28lz.SqfGi/Nw4FA0ITErCgSWw6rxG8IEcrq', 'Informática', '', 0, 1, '2022-08-25 13:51:42', '2022-08-25 13:51:42'),
(16, 'Francine', 'de Oliveira Soares', 'francinesoares86@hotmail.com', '$2a$13$d77Rk3YpOfKe8nXAeG6eM.xTx5P9.JKNRj5Ns6Hfc7o.vw9AhZ.jy', 'bloco B', '', 2, 1, '2022-08-29 12:36:17', '2022-11-28 13:22:43'),
(17, 'ANDREA', 'STASINSKI', 'andrea.stasinski@funbeca.com.br', '$2a$13$8yso4GXtOf1zrIr8GJ1biukf4Q7z61MAkLPB5VCny5jTEhVUUD3hO', 'FATURAMENTO', '', 2, 1, '2022-08-29 18:39:59', '2022-08-29 18:40:45'),
(18, 'Erick', 'Carvalho', 'faturamento6@funbeca.com.br', '$2a$13$Dwt.ZOr9zOru8s/wPIs3ZOXymK92WfKDNfr1Ua.GfrJbMUMAF2nVa', 'Faturamento', '', 2, 1, '2022-11-25 18:34:19', '2022-11-25 18:35:08');

--
-- Índices para tabelas despejadas
--

--
-- Índices para tabela `favorites`
--
ALTER TABLE `favorites`
  ADD PRIMARY KEY (`id`);

--
-- Índices para tabela `sections`
--
ALTER TABLE `sections`
  ADD PRIMARY KEY (`id`);

--
-- Índices para tabela `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `favorites`
--
ALTER TABLE `favorites`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de tabela `sections`
--
ALTER TABLE `sections`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de tabela `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
