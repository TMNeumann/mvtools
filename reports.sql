-- phpMyAdmin SQL Dump
-- version 5.1.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 22-Jul-2024 às 22:08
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
(9, 1, 'evolucaoPorAtendimento', '2022-12-02 19:08:16', '2022-12-02 19:08:16'),
(12, 1, 'prescricaoPorAtendimento', '2023-05-17 18:26:55', '2023-05-17 18:26:55'),
(13, 21, 'evolucaoPorAtendimento', '2023-06-20 14:26:26', '2023-06-20 14:26:26'),
(16, 14, 'evolucaoPorAtendimento', '2023-07-29 16:23:11', '2023-07-29 16:23:11'),
(18, 1, 'pacientesPorNascimento', '2023-09-14 19:04:55', '2023-09-14 19:04:55'),
(25, 6, 'evolucaoPorAtendimento', '2023-12-28 14:58:04', '2023-12-28 14:58:04');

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
(1, 'Faturamento', 'Relatórios de Faturamento', 1, '2022-08-23 14:16:29', '2022-08-23 14:16:29'),
(2, 'Nutrição', '', 1, '2022-12-02 17:10:56', '2022-12-02 17:10:56');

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
(1, 'Thyago', '', 'thyago.neumann@funbeca.com.br', 'sha1$4f683225$1$56c127cf9e606d4294a83b550b0ea621a235787f', NULL, '', 0, 1, '2022-05-12 18:42:39', '2024-06-25 11:15:17'),
(3, 'Rita', '', 'faturamento5@funbeca.com.br', '$2a$13$yXAxsB7ljwE6NTLLD2qWo.gZjOqnGMz9eu2vgOzKvKqHIkuG0o.e2', NULL, NULL, 2, 1, '2022-05-12 19:32:29', '2022-08-25 13:52:02'),
(4, 'Ricardo', '', 'aih@funbeca.com.br', '$2a$13$FI5x2MMoQi4t1HPC3ZDCIufNpdYRvgHyTIEaglEfgRsl1gAy4SyXe', NULL, NULL, 2, 1, '2022-05-12 19:33:05', '2022-08-25 13:52:14'),
(5, 'Dyene', '', 'faturamento3@funbeca.com.br', '$2a$13$0GeZ4HNJTk.xI9429nnx4eqRF/1KV1k9ehYsa77i0YhgvpEARFfZS', NULL, '', 2, 0, '2022-05-12 19:33:58', '2022-08-25 14:05:18'),
(6, 'Rosane', 'Borgert', 'rosane.borgert@funbeca.com.br', '$2a$13$N3RB4pxZrKVrBbZZBfrd6unmjQGMjFYBu3FMUko1MTRCFEjs8RrVi', 'Faturamento', '', 1, 1, '2022-05-12 19:34:47', '2023-12-28 19:26:32'),
(7, 'Joyce', '', 'joyce.henrickson@funbeca.com.br', '$2a$13$DM5ONBLiSHVRivCvYjnm1OTNc2.d/MNJpadWRCB1bBudj7oBGjK1u', NULL, '', 0, 1, '2022-05-16 11:07:48', '2022-12-19 19:37:43'),
(8, 'Marcelo', 'Kolbach', 'marcelo@funbeca.com.br', '$2a$13$.mvxyiRzBs6aaV3LSHLYt.xZAbrNgCCXIKdcmQA7xhzYi7lfH6XbG', 'Informática', '', 0, 1, '2022-05-16 11:08:23', '2023-06-05 11:03:10'),
(9, 'Mariana', 'Almeida', 'mariana.almeida@funbeca.com.br', 'sha1$96ea6da0$1$045fc37bd10a3e510cb9e0614b970cb7ac8cb76f', 'Bloco C', '', 2, 0, '2022-07-13 14:07:22', '2022-11-25 18:33:07'),
(10, 'Alana', 'Grund', 'alana.grund@funbeca.com.br', 'sha1$7d8ec765$1$b19592f076552502987457a5ca8bc05e7b9372a1', 'Bloco Cirúrgico', '', 2, 1, '2022-07-13 14:07:35', '2022-08-25 13:54:55'),
(11, 'uti', '', 'uti@funbeca.com.br', 'sha1$a215280c$1$6110951eb3a9b596f38cf85dae88b4e30e13088e', NULL, '', 2, 1, '2022-07-13 14:07:49', '2024-02-27 14:40:54'),
(12, 'Patricia', 'Ribeiro', 'patricia.ribeiro@funbeca.com.br', 'sha1$85b71da1$1$2be4d337b1ff551e1409266626c14a72ae236ead', 'Bloco A', '', 2, 1, '2022-07-13 14:08:58', '2023-05-02 20:16:18'),
(13, 'Amanda', 'Machado', 'amandamachado487@gmail.com', '$2a$13$3tsYmcYDUM1Tc3FVJrNNUeNxFsZv4qlpNyZnm4InXVGEpDwebbOiq', 'Faturamento', '', 2, 1, '2022-07-13 14:09:11', '2024-01-08 14:05:10'),
(14, 'Teresa', 'Rodrigues Silva', 'teresarodriguessilva1969@gmail.com', 'sha1$8ff8506e$1$4afbbfc5569120017d17e467d55c51833d1af8e7', 'Bloco A', '', 2, 1, '2022-08-23 14:29:51', '2023-07-29 16:21:54'),
(15, 'Bruno', 'Pacheco', 'bruno.pacheco@funbeca.com.br', '$2a$13$UcqaopnDxEeNhTb1I28lz.SqfGi/Nw4FA0ITErCgSWw6rxG8IEcrq', 'Informática', '', 0, 0, '2022-08-25 13:51:42', '2022-12-02 20:42:31'),
(16, 'Francine', 'de Oliveira Soares', 'francinesoares86@hotmail.com', '$2a$13$d77Rk3YpOfKe8nXAeG6eM.xTx5P9.JKNRj5Ns6Hfc7o.vw9AhZ.jy', 'bloco B', '', 2, 1, '2022-08-29 12:36:17', '2023-09-12 18:44:58'),
(17, 'ANDREA', 'STASINSKI', 'andrea.stasinski@funbeca.com.br', '$2a$13$8yso4GXtOf1zrIr8GJ1biukf4Q7z61MAkLPB5VCny5jTEhVUUD3hO', 'FATURAMENTO', '', 2, 1, '2022-08-29 18:39:59', '2022-12-16 12:21:36'),
(18, 'Erick', 'Carvalho', 'faturamento6@funbeca.com.br', '$2a$13$Dwt.ZOr9zOru8s/wPIs3ZOXymK92WfKDNfr1Ua.GfrJbMUMAF2nVa', 'Faturamento', '', 2, 1, '2022-11-25 18:34:19', '2022-11-25 18:35:08'),
(19, 'Vanessa', 'Isquierdo Leivas', 'nutricao@funbeca.com.br', '$2a$13$F6LCqaon2Dq4Qu8J9aovM.ZV6QWWF6vIE3n7EGiEiVyh6KahD1hPG', 'Nutrição', '', 2, 1, '2022-12-05 12:24:27', '2023-04-14 18:19:42'),
(20, 'Juliana', 'Vieira de Almeida', 'juliana.almeida@funbeca.com.br', '$2a$13$uJ88.kKY2Vd9YgCcYgO6JuAISSKOtBrfxWNVSk62LFrOiFKZTjE3y', 'Bloco B', '', 2, 1, '2022-12-19 19:39:04', '2024-01-18 17:29:47'),
(21, 'LEOLA', 'OLIVEIRA SILVEIRA', 'leola.silveira@funbeca.com.br', '$2a$13$9nlMdg/kCH/yITMI3mlDZejam/8dzRGOpQn2eDBRmkY8z2KQq4KA6', 'VÁRIOS', '', 2, 1, '2023-06-05 11:07:22', '2023-08-31 14:42:27'),
(22, 'Rosilene', 'Zacher Skieresz', 'rosilene.skieresz@funbeca.com.br', '$2a$13$n0FPICUnGulAIlyglguMPunNE/ROAfHKgX5VZWcKrK9PJXsf09b7a', 'Bloco A', '', 2, 1, '2023-07-05 18:26:35', '2024-02-26 14:13:36'),
(23, 'Thais', 'Santos', 'thais.santos@funbeca.com.br', '$2a$13$YcOoICkMXCHb.Tp5SeI0ouYvbrG/dqPfjOZyV1.dePfiiiHII5nCG', 'Faturamento', '', 2, 1, '2023-09-08 13:26:44', '2024-02-20 18:47:51'),
(24, 'Berenice', 'Guterres', 'berenice@funbeca.com.br', '$2a$13$1fPGLg9nhslzX3ZTud3G0u9AHudb9FafVaIQi7Jx2qN4PY2cAlA5G', 'Secretaria', '', 1, 1, '2023-09-14 19:06:18', '2023-09-25 18:12:20');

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT de tabela `sections`
--
ALTER TABLE `sections`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de tabela `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
