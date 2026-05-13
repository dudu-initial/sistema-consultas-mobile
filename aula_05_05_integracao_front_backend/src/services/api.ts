import axios from "axios";

/**
 * BASE_URL aponta para o backend Spring Boot.
 *
 * ATENÇÃO:
 * - Expo Web: localhost funciona.
 * - iOS Simulator: localhost funciona.
 * - Android Emulator: use http://10.0.2.2:8080.
 * - Celular físico: use o IP da máquina na rede, exemplo http://192.168.1.100:8080.
 */
const BASE_URL = "http://localhost:8080";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
