# 🐛 Defect Predictor ML Architecture

A full-stack, three-tier microservice application designed to predict software defects using simulated machine learning models. This project demonstrates seamless communication between a modern frontend, a robust enterprise backend, and a dedicated Python analytics engine.

## 🏗️ Architecture Overview

The application is split into three distinct, decoupled services:

1. **Client Interface (React + Vite)**
   * A responsive, dark-mode dashboard built with React.
   * Captures object-oriented code metrics (Cyclomatic Complexity, LCOM, CBO).
   * Communicates asynchronously with the central API gateway.

2. **Core API Gateway (Java Spring Boot + MySQL)**
   * Acts as the central nervous system, routing traffic and handling business logic.
   * Built with Spring Boot and connected to a local MySQL database via Hibernate/JPA.
   * Configured to handle cross-origin requests (CORS) and forward data to the ML engine.

3. **Machine Learning Engine (Python FastAPI)**
   * A high-performance Python backend simulating an ML prediction pipeline.
   * Calculates defect probabilities and generates SHAP (SHapley Additive exPlanations) feature attributions.
   * Exposes a fast, lightweight REST API via Uvicorn.

## 🚀 Tech Stack
* **Frontend:** React, Vite, CSS-in-JS
* **Backend:** Java 17, Spring Boot, Spring Data JPA
* **Database:** MySQL
* **ML/Analytics API:** Python 3, FastAPI, Uvicorn, Pydantic

## 🧠 Core Engineering Concepts Demonstrated
* RESTful API Design & Cross-Origin Resource Sharing (CORS)
* Microservice Orchestration and Port Management
* Relational Database Management and Object-Relational Mapping (ORM)
* State Management and Asynchronous Data Fetching in React
* Virtual Environments and Package Management (npm, Maven, pip)
