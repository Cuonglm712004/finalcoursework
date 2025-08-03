<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-6 text-center">
        <div class="error-content">
          <div class="error-icon mb-4">
            <i class="fas fa-exclamation-triangle text-warning" style="font-size: 5rem;"></i>
          </div>
          
          <h1 class="display-1 fw-bold text-muted">404</h1>
          <h2 class="mb-4">Page Not Found</h2>
          
          <p class="lead mb-4">
            Sorry, the page you are looking for does not exist or has been moved.
          </p>
          
          <div class="d-flex gap-3 justify-content-center">
            <router-link to="/" class="btn btn-primary">
              <i class="fas fa-home me-2"></i>
              Go to Home
            </router-link>
            
            <router-link to="/books" class="btn btn-outline-primary">
              <i class="fas fa-book me-2"></i>
              View Book List
            </router-link>
          </div>
          
          <div class="mt-5">
            <p class="text-muted small">
              If you think this is an error, please contact us.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound'
}
</script>

<style scoped>
.error-content {
  padding: 4rem 0;
}

.error-icon {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
}

.display-1 {
  font-size: 8rem;
  line-height: 1;
}

.btn {
  border-radius: 0.5rem;
  font-weight: 500;
}
</style>
