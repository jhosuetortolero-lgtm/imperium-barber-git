# AI Module

This module is intentionally separated from core scheduling and billing logic.

- `src/core/ai`: provider-agnostic orchestration, prompt building and request contracts.
- `src/modules/ai`: future UI, tool registry and adapters.
- All tool execution must verify tenant context and user role before mutating data.
