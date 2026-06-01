# ============================================
# fikua.com - Makefile
# ============================================

.PHONY: help build dev clean pull push

.DEFAULT_GOAL := help

# Colors
BLUE := \033[0;34m
GREEN := \033[0;32m
YELLOW := \033[0;33m
NC := \033[0m

# ==========================================
# Help
# ==========================================
help: ## Show this help message
	@echo "$(BLUE)fikua.com - Available Commands$(NC)"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "$(GREEN)%-25s$(NC) %s\n", $$1, $$2}'
	@echo ""
	@echo "$(YELLOW)Deployment: pushing to main triggers a Cloudflare Pages build (see wrangler.toml).$(NC)"

# ==========================================
# Build
# ==========================================
build: ## Build the site
	@echo "$(BLUE)Building site...$(NC)"
	npm run build
	@echo "$(GREEN)Build completed$(NC)"

dev: ## Start dev server (rebuild on change + serve dist/ at :8080)
	@echo "$(BLUE)Starting dev mode...$(NC)"
	@echo "$(GREEN)Serving http://localhost:8080/en/  (Ctrl-C to stop)$(NC)"
	@npm run dev & \
		WATCH_PID=$$!; \
		trap 'kill $$WATCH_PID 2>/dev/null' EXIT INT TERM; \
		python3 -m http.server 8080 --directory dist

clean: ## Remove build output
	@echo "$(BLUE)Cleaning dist/...$(NC)"
	rm -rf dist/
	@echo "$(GREEN)Clean completed$(NC)"

# ==========================================
# Git Sync
# ==========================================
pull: ## Pull changes from remote
	@echo "$(YELLOW)Pulling changes from remote...$(NC)"
	@git pull || echo "$(YELLOW)Could not pull$(NC)"
	@echo "$(GREEN)Pull completed$(NC)"

push: ## Commit and push all changes
	@echo "$(YELLOW)Pushing changes...$(NC)"
	@git add .
	@git commit -m "Auto-sync $$(date '+%Y-%m-%d %H:%M')" || echo "$(YELLOW)No changes to commit$(NC)"
	@git push || echo "$(YELLOW)Could not push$(NC)"
	@echo "$(GREEN)Push completed$(NC)"
