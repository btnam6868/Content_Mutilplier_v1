/**
 * Retry utility với exponential backoff
 * Dùng khi LLM trả về JSON không hợp lệ
 */

/**
 * Sleep function
 */
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry một async function với exponential backoff
 *
 * @param fn - Function cần retry
 * @param maxRetries - Số lần retry tối đa (default: 3)
 * @param baseDelay - Delay ban đầu tính bằng ms (default: 1000)
 * @returns Result từ function
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      // Thử thực hiện function
      const result = await fn();

      if (attempt > 0) {
        console.log(`✅ Retry successful after ${attempt} attempt(s)`);
      }

      return result;

    } catch (error) {
      lastError = error as Error;

      // Nếu đã hết số lần retry, throw error
      if (attempt === maxRetries) {
        console.error(`❌ Max retries (${maxRetries}) reached`);
        break;
      }

      // Calculate delay với exponential backoff: 1s, 2s, 4s
      const delay = baseDelay * Math.pow(2, attempt);

      console.warn(
        `⚠️  Attempt ${attempt + 1} failed: ${error}. Retrying in ${delay}ms...`
      );

      // Wait trước khi retry
      await sleep(delay);
    }
  }

  // Nếu tất cả các lần thử đều fail
  throw new Error(
    `Failed after ${maxRetries} retries. Last error: ${lastError?.message}`
  );
}
